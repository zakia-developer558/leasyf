import { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import Button from '../Button'
import DashboardPageTitle from '../DashboardPageTitle'
import DropdownFilter from '../DropdownFilter'
import PlusCircleIcon from '../icons/PlusCircleIcon'
import Pagination from '../Pagination'
import SearchInput from '../SearchInput'
import Table from '../Table'
import ButtonIcon from '@/assets/Button.png'
import Table_loan from '../Table_loan'
import Table_Advertisement from '../Table_Advertisement'
import ViewAdModal from '../ViewAdModal'
import DeleteAdModal from '../DeleteAdModal'
import EditAdModal from '../EditAdModal'
import axios from 'axios'
import toast from 'react-hot-toast'

const Advertisement = ({ data, user, showLenderDetails }) => {
    // State for the View Details Modal
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedAdData, setSelectedAdData] = useState(null)

    // --- Delete Modal State ---
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [adToDeleteData, setAdToDeleteData] = useState(null)
    const [isDeleting, setIsDeleting] = useState(false)

    // --- Edit Modal State ---
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [adToEditData, setAdToEditData] = useState(null)

    // --- Filter & Sort State ---
    const [searchTerm, setSearchTerm] = useState('')
    const [sortOption, setSortOption] = useState('Ostatnio Dodane') // Default sort

    // --- Pagination State ---
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    // Calculate items for the current page
    const indexOfLastItem = currentPage * itemsPerPage
    // NOTE: We now calculate currentItems AFTER filtering/sorting
    // const totalItems = data.length; // totalItems is now based on filtered list

    // --- Filtering & Sorting Logic (Memoized) ---
    const filteredAndSortedData = useMemo(() => {
        let processedData = [...data] // Use the data prop

        // Apply Search Filter (only if searchTerm is not empty)
        if (searchTerm) {
            processedData = processedData.filter(item =>
                item.title?.toLowerCase().includes(searchTerm.toLowerCase())
                // Add other fields to search if needed:
                // || item.description?.toLowerCase().includes(searchTerm.toLowerCase())
                // || item.category?.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // Apply Sorting
        switch (sortOption) {
            case 'Ostatnio Dodane': // Date Descending
                processedData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                break
            case 'Najstarsze': // Date Ascending
                processedData.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                break
            case 'Alfabetycznie': // Title Ascending
                processedData.sort((a, b) => a.title.localeCompare(b.title))
                break
            case 'Cena Rosnąco': // Price Ascending
                processedData.sort((a, b) => a.price - b.price)
                break
            case 'Cena Malejąco': // Price Descending
                processedData.sort((a, b) => b.price - a.price)
                break
            default:
                // Default to Ostatnio Dodane if something goes wrong
                processedData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        }

        return processedData
    }, [data, searchTerm, sortOption]) // Recalculate when data, search, or sort changes

    // --- Updated Pagination Calculations ---
    const totalItems = filteredAndSortedData.length
    const indexOfFirstItem = indexOfLastItem - itemsPerPage
    const currentItems = filteredAndSortedData.slice(indexOfFirstItem, indexOfLastItem)

    // Handler for changing page
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
        // Optionally scroll to top of table on page change
        // window.scrollTo({ top: document.getElementById('advertisement-table')?.offsetTop || 0, behavior: 'smooth' });
    }

    // --- Effect to reset page when filters change ---
    useEffect(() => {
        setCurrentPage(1) // Reset to first page when search or sort changes
    }, [searchTerm, sortOption])

    // Function to open the modal with specific ad data
    const handleViewDetailsClick = (adData) => {
        setSelectedAdData(adData)
        setIsModalOpen(true)
    }

    // Function to close the modal
    const handleCloseModal = () => {
        setIsModalOpen(false)
        setSelectedAdData(null)
    }

    // Handlers for filter/sort changes
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value)
    }
    const handleSortChange = (event) => {
        setSortOption(event.target.value)
    }

    // --- Fetching State (assuming data comes from fetch now) ---
    // Add state for fetched data if Advertisement fetches data itself
    // const [adsData, setAdsData] = useState(data); // Initialize with prop if data comes from parent
    // const [isLoading, setIsLoading] = useState(false); // Manage loading if fetching here

    // --- Refactored Data Fetching (Example - Adapt if data is fetched elsewhere) ---
    // This assumes Advertisement itself is responsible for fetching, 
    // modify if data is passed down already fetched from rental/page.jsx
    const fetchData = async () => {
        // setIsLoading(true);
        // try {
        //     const token = localStorage.getItem('token');
        //     const response = await axios.get('API_ENDPOINT', { headers: { Authorization: `Bearer ${token}` } });
        //     if (response.data && response.data.success) {
        //         setAdsData(response.data.ads || []);
        //     }
        // } catch (error) {
        //     console.error("Error fetching data:", error);
        //     toast.error("Failed to fetch data");
        // } finally {
        //     // setIsLoading(false);
        // }
        // ** IMPORTANT: If data is fetched in parent (rental/page.jsx), 
        // ** you need a way to trigger refetch there after delete.
        // ** E.g., pass down a refetch function prop. For now, we'll just filter the existing state.
        console.log("Simulating data refresh after delete...")
    }

    // --- Delete Handlers ---
    const handleDeleteClick = (adData) => {
        setAdToDeleteData({ _id: adData._id, title: adData.title })
        setIsDeleteModalOpen(true)
    }

    const handleCloseDeleteModal = () => {
        setIsDeleteModalOpen(false)
        setAdToDeleteData(null)
    }

    const handleConfirmDelete = async () => {
        if (!adToDeleteData?._id) return

        setIsDeleting(true)
        const token = localStorage.getItem('token')
        const deleteUrl = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/delete-listing/${adToDeleteData._id}`

        try {
            const response = await axios.delete(deleteUrl, {
                headers: { 'Authorization': `Bearer ${token}` }
            })

            if (response.data && response.data.success) {
                toast.success(`Ogłoszenie "${adToDeleteData.title}" usunięte pomyślnie!`)
                handleCloseDeleteModal()
                // TODO: Implement proper data refresh!
                // Option 1: Refetch from API
                // fetchData()
                // Option 2: Filter state (temporary, if data not re-fetched from parent)
                // setAdsData(prev => prev.filter(ad => ad._id !== adToDeleteData._id))
                
                // Reload the page after successful deletion
                window.location.reload();
                
            } else {
                throw new Error(response.data?.message || response.data?.error || 'Nie udało się usunąć ogłoszenia.')
            }

        } catch (error) {
            console.error("Delete error:", error)
            const errMsg = error.response?.data?.message || error.response?.data?.error || error.message || 'Wystąpił błąd podczas usuwania ogłoszenia.'
            toast.error(errMsg)
        } finally {
            setIsDeleting(false)
        }
    }

    // --- Edit Handlers ---
    const handleEditClick = (adData) => {
        setAdToEditData(adData)
        setIsEditModalOpen(true)
    }

    const handleCloseEditModal = () => {
        setIsEditModalOpen(false)
        setAdToEditData(null)
    }

    return (
        <div>
            <div className='flex flex-wrap items-start gap-4'>
                {/* Add Listing Button */}
                <div className='flex w-full md:w-auto'>
                    <Button
                        path={'/dashboard/add-an-ad'}
                        className='px-3 font-firaSans bg-castletonGreen text-white flex items-center gap-2'>
                        <PlusCircleIcon />
                        Dodaj ogłoszenie
                    </Button>
                </div>

                {/* Filters and Search */}
                <div className='flex flex-wrap justify-between items-end w-full gap-2'>
                    {/* Left Section */}
                    <div className='flex flex-row items-center gap-2'>
                        <strong className='text-sm sm:text-base'>
                            {/* Calculate and display dynamic range */}                             Pokazuje {totalItems > 0 ? indexOfFirstItem + 1 : 0} - {Math.min(indexOfLastItem, totalItems)}
                        </strong><span className='text-sm sm:text-base'>
                            {/* Display dynamic total count */}                             z {totalItems} Ogłoszeń
                        </span>
                        <Image
                            src={ButtonIcon}
                            alt=''
                            width={20}
                            height={20}
                            className='mr-2'
                        />
                    </div>

                    {/* Right Section */}
                    <div className='flex flex-wrap justify-end items-center gap-4 w-full md:w-auto'>
                        <DropdownFilter
                            value={sortOption}         // Pass state value
                            onChange={handleSortChange} // Pass state handler
                        />
                        <SearchInput
                            id='search-rentals'
                            placeholder='Szukaj...'
                            value={searchTerm}         // Pass state value
                            onChange={handleSearchChange} // Pass state handler
                            className='w-full sm:w-[260px]'
                        />
                    </div>
                </div>
            </div>

            <Table_Advertisement
                data={currentItems}
                className='mt-4'
                onDeleteClick={handleDeleteClick}
                onViewDetailsClick={handleViewDetailsClick}
                onEditClick={handleEditClick}
                id="advertisement-table"
            />

            {/* Configure Pagination Component */}
            {totalItems > itemsPerPage && (
                <Pagination
                    currentPage={currentPage}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                    onPageChange={handlePageChange}
                    className='mt-8'
                />
            )}

            {/* Conditionally render the modal */}
            {isModalOpen && (
                <ViewAdModal ad={selectedAdData} user={user} ads={data} onClose={handleCloseModal} />
            )}

            {/* Conditionally render the delete modal */}
            <DeleteAdModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                adTitle={adToDeleteData?.title}
                isDeleting={isDeleting}
            />

            {/* Conditionally render the edit modal */}
            <EditAdModal
                isOpen={isEditModalOpen}
                onClose={handleCloseEditModal}
                adData={adToEditData}
            />
        </div>
    )
}

export default Advertisement
