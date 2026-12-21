import {createElement} from "react";
import {LinearEcommerceGift} from "../icons/LinearEcommerceGift.js";
const styles={linear:LinearEcommerceGift};
function Gift({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Gift};
