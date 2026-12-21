import {createElement} from "react";
import {LinearEcommerceGiftCard} from "../icons/LinearEcommerceGiftCard.js";
const styles={linear:LinearEcommerceGiftCard};
function GiftCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GiftCard};
