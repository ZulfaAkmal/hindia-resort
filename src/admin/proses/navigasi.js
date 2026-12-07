export const navigationGroups = [
    {
        label: 'OVERVIEW',
        items: [
            {
                label: 'Dashboard',
                to: '/admin/dashboard',
                icon: 'dashboard'
            }
        ]
    },
    {
        label: 'MANAGEMENT',
        items: [
            {
                label: 'Products',
                to: '/admin/produk',
                icon: 'products'
            },
            {
                label: 'Orders',
                to: '/admin/order',
                icon: 'orders',
                badge: 8
            }
        ]
    },
    {
        label: 'EXPERIENCE',
        items: [
            {
                label: 'Dining',
                to: '/admin/dining',
                icon: 'dining'
            },
            {
                label: 'Wellness',
                to: '/admin/wellness',
                icon: 'wellness'
            },
            {
                label: 'Offers',
                to: '/admin/offers',
                icon: 'offers'
            }
        ]
    }
]