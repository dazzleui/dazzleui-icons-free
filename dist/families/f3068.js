import {createElement} from "react";
import {LinearMoneyYenSign} from "../icons/LinearMoneyYenSign.js";
const styles={linear:LinearMoneyYenSign};
function YenSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {YenSign};
