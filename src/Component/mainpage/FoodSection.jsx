import React from 'react'
import Foodimage from './Foodimage'

const FoodSection = () => {
  const food = [
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/5eba3b6e-0ad2-4e55-b90a-13cfe571083f_211501.JPG",
      fooditem: "KFC"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/120601f2-06c6-4fa4-8353-e6e4ddcc46ad_101033.jpg",
      fooditem: "Burger King"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/1/ceb89d1f-97f2-4360-8179-8bfdeb678491_443672.JPG",
      fooditem: "Pizza Hut"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/13/e6c664a2-969d-4b92-9ca1-939ab8acc8e8_460946.JPG",
      fooditem: "WoW ! China"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/5eba3b6e-0ad2-4e55-b90a-13cfe571083f_211501.JPG",
      fooditem: "WoW ! Momo"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/8/8/ed979422-0348-43eb-b2ef-b834eddfd8cb_175745.JPG",
      fooditem: "Keventers - Milkshakes & Desserts"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/4/28/47e3255d-0dcf-433f-9ab5-f3301179bc72_103227.jpg",
      fooditem: "Street Foods By Punjab Grill"
    },
    {
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2024/9/26/644bb4ee-ed0b-4ad7-8323-0225d30f75c2_100738.jpg",
      fooditem: "Potato Fry"
    }
  ]

  return (
    <div>
      <div className="foodcontainer">
        <div className="aboutfood">
          <h1>BestFood Outlet Near me</h1>

          {/* ✅ Fixed SVG (class → className, xlink:href → xlinkHref) */}
          <div className="btnwrap">
            <button>
            <svg aria-hidden="true" height="16" width="16" className="sc-fsYeqs kmeTiB">
              <use xlinkHref="/core/sprite-DcNCsSWe.svg#arrowBack16"></use>
            
            </svg>
               
          </button>
          <button>
            <svg aria-hidden="true" height="16" width="16" className="sc-fsYeqs kmeTiB">
              <use xlinkHref="/core/sprite-DcNCsSWe.svg#arrowFront16"></use>
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* ✅ Added key={index} to remove warning */}
     <div className='foodlist'>
         {food.map((ele, index) => {
        return (
          <Foodimage
            key={index}   // 👈 important for React list rendering
            index={index}
            ele={ele}
            image={ele.image}
            food={ele.fooditem}
          />
        )
      })}
     </div>
    </div>
  )
}

export default FoodSection
