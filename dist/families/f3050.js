import {createElement} from "react";
import {LinearMoneyMoneybag} from "../icons/LinearMoneyMoneybag.js";
const styles={linear:LinearMoneyMoneybag};
function Moneybag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Moneybag};
