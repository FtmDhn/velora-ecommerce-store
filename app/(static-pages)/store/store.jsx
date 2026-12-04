'use client'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const useBasket = create(
    persist(
        (set) => ({
            basket: [],
            notification: {
                open: false,
                id: 0,
                title: '',
                message: '',
                severity: 'success'
            },

            closeNotification: () => set(state => ({
                notification: {
                    ...state.notification,
                    open: false
                }
            })),

            addPro: (product) => set((state) => {

                const exs = state.basket.find(
                    item => item.id === product.id
                )

                if (exs) {
                    return {
                        notification: {
                            open: true,
                            id: state.notification.id + 1,
                            title: 'Already in your basket',
                            message: 'You can change its quantity in your basket.',
                            severity: 'warning'
                        }
                    }
                }
                else {
                    return {
                        basket: [
                            ...state.basket,
                            { ...product, quantity: product.quantity ?? 1 }
                        ],

                        notification: {
                            open: true,
                            id: state.notification.id + 1,
                            title: 'Added to your basket',
                            message: 'Your product has been added successfully.',
                            severity: 'success'
                        }
                    }
                }
            }),

            addPlus: (id) => set((state) => ({

                basket: state.basket.map(item => {

                    if (item.id === id && item.quantity < item.stock) {
                        return {
                            ...item,
                            quantity: item.quantity + 1
                        }
                    }
                    else {
                        return item
                    }

                })

            })),

            addRemove: (id) => set((state) => ({

                basket: state.basket.map(item => {

                    if (item.id === id && item.quantity > 1) {
                        return {
                            ...item,
                            quantity: item.quantity - 1
                        }
                    }
                    else {
                        return item
                    }

                })

            })),

            removeProduct: (id) => set((state) => ({

                basket: state.basket.filter(item => item.id !== id)

            }))

        }),

        {
            name: 'velora-basket',

            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                basket: state.basket
            })
        }

    )
)
export default useBasket