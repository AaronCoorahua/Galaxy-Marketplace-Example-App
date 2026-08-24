import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/router";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useFlags } from "flagsmith/react";
import { useToast } from "@/components/ui/use-toast";
import galaxyMarketLogo from '@/public/market.png'
import SuggestedItems from '@/components/ui/marketcomponents/suggestedItems';

interface InventoryItem {
  id: string | number;
  item: string;
  cost: number;
}
// @ts-nocheck
export function StoreCart({ cart, setCart }: { cart: any; setCart: any }) {
  const router = useRouter();

// Feature Flag de Flagsmith que activa/desactiva el componente de items
// sugeridos en la página del carrito.

  const flags = useFlags(["cart_suggested_items"]);
  const cartSuggestedItems = flags.cart_suggested_items?.enabled;

  const totalCost = (cart || []).reduce(
    (total: number, item: InventoryItem) => total + Number(item.cost),
    0
  );

  const cartNumOfItems = cart.length;
  const { toast } = useToast();

  const cartClick = () => {
    // Sin equivalente de tracking de eventos en Flagsmith.
  };

  const checkOut = () => {
    toast({
      title: `Checkout is successful! Enjoy your purchase!`,
      wrapperStyle: "bg-gradient-experimentation text-white font-sohne text-base"
    });

    setCart([]);
    router.push("/marketplace");
  };

  const continueShopping = () => {
    router.push("/marketplace");
  };

    // Flagsmith no tiene equivalente al tracking de eventos custom de
    // LaunchDarkly (customer-checkout / in-cart-total-price), así que
    // checkOutTracking queda como no-op.

    const checkOutTracking = () => {
    };    

  return (
    <Sheet>
      <SheetTrigger onClick={() => cartClick()} asChild>
        <div className="relative cursor-pointer">
          <ShoppingCart className="cart" color={"white"} />
          <div className="bg-gradient-experimentation w-3 h-3 sm:w-[1rem] sm:h-[1rem] flex justify-center align-center items-center  rounded-[100%] absolute top-[-5px] right-[-10px]">
            <span className="text-white mt-[.15rem] sm:mt-1 absolute text-xs sm:text-sm ">
              {cartNumOfItems}
            </span>
          </div>
        </div>
      </SheetTrigger>

      <SheetContent className="w-full sm:w-2/3 lg:w-1/2 xl:w-1/3 overflow-auto" side="right">
        <SheetHeader>
          <SheetTitle className="font-sohne text-2xl bg-gradient-experimentation text-transparent bg-clip-text">
            Cart
          </SheetTitle>

        </SheetHeader>
        <Table className="font-sohnelight">

          {/* <TableCaption>Your Items</TableCaption> */}

          <TableHeader>
            <TableRow>
              <TableHead />
              <TableHead>Item</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cart.length > 0 ? (
              cart?.map((item: InventoryItem, index: number) => {
                return (
                  <TableRow key={`${item.id}-${index}`}>
                    <TableCell> <img src={`${item.image ? item.image?.src : galaxyMarketLogo.src}`} alt={item.item} className="h-10 w-10 sm:h-20 sm:w-20" /></TableCell>
                    <TableCell className="">{item.item}</TableCell>
                    <TableCell className="">${item.cost}</TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow key={1}>
                <TableCell className="">Add an Item!</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <hr className="my-4 border-t border-gray-200" />

        <SheetFooter>

          <div className="w-full px-4 ">
            <div className="w-full px-4 flex justify-between">
              <p className="pb-4 font-sohne">Total:</p>
              <p className="pb-4 font-sohne">${totalCost.toFixed(2)}</p>
            </div>
            <SheetTrigger onClick={checkOut} asChild>
              <Button
                onClick={checkOutTracking}
                className="w-full bg-gradient-experimentation hover:brightness-[120%] rounded-none" 
                >
                Checkout
              </Button>
            </SheetTrigger>
              
          { /* this code below is the code for the suggested items component.  If the feature flag is turned on, then it will show the suggested items.  If the feature flag is turned off, then it will show a button that will take the user back to the marketplace. */ }
          
          {cartSuggestedItems ? (
          
          <SuggestedItems
              cart={cart}
              setCart={setCart}
            />
          ) : (
            <SheetTrigger onClick={continueShopping} asChild>
              <div className="text-center mt-4">
                <Button
                  className="text-md  bg-gradient-experimentation hover:brightness-[120%] text-transparent bg-clip-text rounded-none"
                >
                  Continue Shopping →
                </Button>
              </div>
            </SheetTrigger>
          )}

          </div>
        </SheetFooter>

      </SheetContent>
    </Sheet>
  );
}
