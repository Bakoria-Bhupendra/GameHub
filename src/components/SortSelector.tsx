import { Button, Menu, Portal } from '@chakra-ui/react'

interface Props {
  onSelectSortOrder: (order: string) => void
  sortOrder: string
}

const SortSelector = ( { onSelectSortOrder, sortOrder }: Props ) => {
  const sortOrders = [
    { value: '', label: 'Relevance' },
    { value: '-added', label: 'Date added' },
    { value: 'name', label: 'Name' },
    { value: '-released', label: 'Released Date' },
    { value: 'metacritic', label: 'Popularity' },
    { value: '-rating', label: 'Average Rating' },
  ]

  const currentSortOrder = sortOrders.find(order => order.value === sortOrder)?.label || 'Relevance'

    return (
  <Menu.Root>
        <Menu.Trigger asChild>
          <Button variant="outline" size="sm">
            Order by: {currentSortOrder}
          </Button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              {sortOrders.map((order) => (
                <Menu.Item onClick={() => onSelectSortOrder(order.value)} key={order.value} value={order.value}>
                  {order.label}
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    )
}

export default SortSelector