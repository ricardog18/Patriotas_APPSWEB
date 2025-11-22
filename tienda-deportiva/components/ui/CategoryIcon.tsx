import {Category} from '@prisma/client'
import Image from "next/image"
import Link from "next/link"

type CategoryIconProps = {
  category: Category
}

export default function CategoryIcon({category}:CategoryIconProps) {
  return (
    <div className='flex items-center gap-4 border-t border-gray-200 last-of-type:border-b hover:bg-amber-400 cursor-pointer'>
      <Link
        className='text-xl font-bold'
        href={`/order/${category.slug}`}>
        <div className='w-100 h-16 relative'>
          <Image
            fill
            src={`/icon_${category.slug}.svg`}
            alt="Imagen categoria"                    
          />
          {category.name}      
        </div>                
      </Link>        
    </div>
  )
}
