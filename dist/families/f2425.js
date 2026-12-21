import {createElement} from "react";
import {LinearEcommerceGiftAlt} from "../icons/LinearEcommerceGiftAlt.js";
const styles={linear:LinearEcommerceGiftAlt};
function GiftAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GiftAlt};
