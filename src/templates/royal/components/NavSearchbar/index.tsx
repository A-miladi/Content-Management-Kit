import Button from '@/components/ui/Button'
import Search from '@/components/ui/Icons/Search'
import TextInput from '@/components/ui/TextInput'
import { colors } from '@/store/settings'

function NavSearchbar() {
  return (
    <div className='relative hidden lg:flex'>
      <TextInput placeholder='جستجوی محصولات' className='bg-[#F4F4F4] h-[50px] w-[337px] rounded-full px-6 text-black' />
      <Button style={{backgroundColor:colors.secondary}} className='flex justify-center items-center w-[44px] h-[44px] rounded-full absolute left-1 top-1/2 transform -translate-y-1/2'>
      {<Search color='#fff' size={24}/>}
      </Button>
    </div>
  )
}

export default NavSearchbar
