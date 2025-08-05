'use client'

import React, { useEffect, useState } from "react";
import { Mail, ShoppingCart, CreditCard, Star, CalendarCheck } from 'lucide-react';
import DashboardPageTitle from '@/components/DashboardPageTitle';
import axios from "axios";
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

const NotificationsPage = () => {
  const router = useRouter();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch notifications on mount
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/notification/notifications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNotifications(res.data.notifications || []);
    } catch (err) {
      toast.error("Failed to load notifications");
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/notification/notifications/mark-read`,
        { ids: [notificationId] },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      setNotifications(prev =>
        prev.map(n => (n._id === notificationId ? { ...n, read: true } : n))
      );
      
      return true;
    } catch (err) {
      toast.error("Failed to mark notification as read");
      return false;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_message': return <Mail size={16} className="text-blue-500" />;
      case 'new_order': return <ShoppingCart size={16} className="text-green-500" />;
      case 'booking_confirmation': return <CalendarCheck size={16} className="text-purple-500" />;
      case 'payment_success': return <CreditCard size={16} className="text-teal-500" />;
      case 'payment_failure': return <CreditCard size={16} className="text-red-500" />;
      case 'review_received': return <Star size={16} className="text-yellow-500" />;
      default: return <Mail size={16} className="text-gray-500" />;
    }
  };

  const handleNotificationClick = async (notification, e) => {
    e.preventDefault(); // Prevent any default behavior
    
    try {
      // First mark as read
      await handleMarkAsRead(notification._id);
      
      // Then navigate based on type
      switch (notification.type) {
        case 'new_message':
          router.push('/dashboard/news');
          break;
        case 'new_order':
          router.push('/dashboard/rental');
          break;
        case 'booking_confirmation':
          router.push('/dashboard/rental');
          break;
        case 'payment_success':
        case 'payment_failure':
          router.push('/dashboard/payments');
          break;
        case 'review_received':
          router.push('/dashboard/reviews');
          break;
        default:
          if (notification.link) {
            router.push(notification.link);
          } else {
            toast.info(notification.message || notification.title);
          }
      }
      
      // Force a hard refresh if needed (remove if not necessary)
      router.refresh();
    } catch (error) {
      console.error("Navigation error:", error);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('pl-PL', options);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <DashboardPageTitle title="Powiadomienia" />
      
      <div className="mt-6 bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center p-8 text-gray-500">
            Brak powiadomień
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {notifications.map((item) => (
              <li 
                key={item._id} 
                className={`p-4 hover:bg-gray-50 cursor-pointer ${!item.read ? 'bg-blue-50' : ''}`}
                onClick={(e) => handleNotificationClick(item, e)}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {getNotificationIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <h3 className={`text-sm ${!item.read ? 'font-bold' : 'font-medium'} text-gray-900`}>
                        {item.title}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {formatDate(item.createdAt)}
                      </span>
                    </div>
                    {item.message && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {item.message}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;