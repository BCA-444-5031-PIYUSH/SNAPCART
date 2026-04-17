'use client'
import AdminOrderCard from '@/components/AdminOrderCard'
import { getSocket } from '@/lib/socket'

import { IUser } from '@/models/user.model'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'

import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
interface IOrder {
    _id?: string
    user: string
    items: [
        {
            grocery: string,
            name: string,
            price: string,
            unit: string,
            image: string
            quantity: number
        }
    ]
    ,
    isPaid: boolean
    totalAmount: number,
    paymentMethod: "cod" | "online"
    address: {
        fullName: string,
        mobile: string,
        city: string,
        state: string,
        pincode: string,
        fullAddress: string,
        latitude: number,
        longitude: number
    }
    assignment?: string
    assignedDeliveryBoy?: IUser
    status: "pending" | "out of delivery" | "delivered",
    createdAt?: Date
    updatedAt?: Date
}
function ManageOrders() {
    const [orders,setOrders]=useState<IOrder[]>()
    const router=useRouter()
    useEffect(()=>{
      const getOrders=async ()=>{
        try {
            const result=await axios.get("/api/admin/get-orders")
            setOrders(result.data)
        } catch (error) {
           console.log(error) 
        }
      }
      getOrders()
    },[])


    useEffect(()=>{
     const socket=getSocket()
     socket?.on("new-order",(newOrder)=>{
      setOrders((prev)=>[newOrder,...prev!])
     })
     socket.on("order-assigned",({orderId,assignedDeliveryBoy})=>{
      setOrders((prev)=>prev?.map((o)=>(
  o._id==orderId?{...o,assignedDeliveryBoy}:o
)))
     })
     return ()=>{
      socket.off("new-order")
      socket.off("order-assigned")

     }
    },[])
const [reportText, setReportText] = useState<string>("")

  const totalOrders = orders?.length ?? 0
  const totalRevenue = orders?.reduce((sum, order) => sum + (order.totalAmount || 0), 0) ?? 0
  const paidOrders = orders?.filter((order) => order.isPaid).length ?? 0
  const codOrders = orders?.filter((order) => order.paymentMethod === 'cod').length ?? 0
  const onlineOrders = orders?.filter((order) => order.paymentMethod === 'online').length ?? 0

  const buildReportText = () => {
    if (!orders || orders.length === 0) return 'No orders available to report.'

    const reportLines: string[] = []
    reportLines.push('SnapCart Orders Full Report')
    reportLines.push('Generated: ' + new Date().toLocaleString())
    reportLines.push('Total orders: ' + totalOrders)
    reportLines.push('Total revenue: ₹' + totalRevenue.toFixed(2))
    reportLines.push('Paid orders: ' + paidOrders)
    reportLines.push('COD orders: ' + codOrders)
    reportLines.push('Online orders: ' + onlineOrders)
    reportLines.push('')

    orders.forEach((order, idx) => {
      reportLines.push(`Order ${idx + 1} (${order._id ?? 'N/A'})`)
      reportLines.push(`User: ${order.user}`)
      reportLines.push(`Status: ${order.status || 'N/A'}`)
      reportLines.push(`Payment: ${order.paymentMethod} / ${order.isPaid ? 'Paid' : 'Unpaid'}`)
      reportLines.push(`Total: ₹${order.totalAmount?.toFixed?.(2) ?? order.totalAmount ?? 0}`)
      reportLines.push(`Address: ${order.address?.fullAddress ?? 'N/A'}, ${order.address?.city ?? ''}`)
      reportLines.push('Items:')
      order.items?.forEach((item) => {
        reportLines.push(` - ${item.name} x${item.quantity} @ ₹${item.price}`)
      })
      reportLines.push('')
    })

    return reportLines.join('\n')
  }

  const handleGenerateReport = () => {
    setReportText(buildReportText())
  }

  const handleExportPdf = async () => {
    if (!orders || orders.length === 0) {
      alert('No orders available to export.')
      return
    }

    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF({ unit: 'pt', format: 'a4' })
      const generated = buildReportText()
      const lines = generated.split('\n')

      let y = 40
      const lineHeight = 16
      doc.setFontSize(12)

      lines.forEach((line) => {
        if (y > 780) {
          doc.addPage()
          y = 40
        }
        doc.text(line, 40, y)
        y += lineHeight
      })

      const fileName = `snapcart-orders-report-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.pdf`
      doc.save(fileName)
    } catch (error) {
      console.error('PDF export failed:', error)
      alert('Failed to export PDF. Please install jspdf: npm install jspdf')
    }
  }

  return (
    <div className='min-h-screen bg-gray-50 w-full'>
      <div className='fixed top-0 left-0 w-full backdrop-blur-lg bg-white/70 shadow-sm border-b z-50'>
<div className='max-w-3xl mx-auto flex items-center gap-4 px-4 py-3'>
 <button className='p-2 bg-gray-100 rounded-full hover:bg-gray-200 active:scale-95 transition' onClick={()=>router.push("/")}> 
<ArrowLeft size={24} className="text-green-700"/>
 </button>
 <h1 className="text-xl font-bold text-gray-800">Manage Orders</h1>
</div>
</div>
<div className='max-w-6xl mx-auto px-4 pt-24 pb-16 space-y-8'>
  <div className='bg-white shadow rounded-lg p-4 border'>
    <div className='flex flex-wrap items-center justify-between gap-2 mb-3'>
      <h2 className='text-lg font-semibold'>Orders Report Summary</h2>
      <div className='flex gap-2'>
        <button onClick={handleGenerateReport} className='px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700'>Generate Report</button>
        <button onClick={handleExportPdf} className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700'>Export to PDF</button>
      </div>
    </div>
    <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
      <div className='p-2 bg-gray-100 rounded'>Total Orders: {totalOrders}</div>
      <div className='p-2 bg-gray-100 rounded'>Total Revenue: ₹{totalRevenue.toFixed(2)}</div>
      <div className='p-2 bg-gray-100 rounded'>Paid Orders: {paidOrders}</div>
      <div className='p-2 bg-gray-100 rounded'>COD Orders: {codOrders}</div>
      <div className='p-2 bg-gray-100 rounded'>Online Orders: {onlineOrders}</div>
    </div>
    {reportText ? (
      <pre className='mt-4 text-xs whitespace-pre-wrap bg-slate-50 border p-3 rounded'>{reportText}</pre>
    ) : (
      <p className='mt-4 text-sm text-gray-500'>Click "Generate Report" to see the full order breakdown.</p>
    )}
  </div>
<div className='space-y-6'>
{orders?.map((order,index)=>(
    <AdminOrderCard key={index} order={order}/>
))}
</div>
</div>

    </div>
  )
}

export default ManageOrders
