import {createElement} from "react";
import {LinearMoneyBitcoinSign} from "../icons/LinearMoneyBitcoinSign.js";
const styles={linear:LinearMoneyBitcoinSign};
function BitcoinSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BitcoinSign};
