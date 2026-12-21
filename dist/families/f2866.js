import {createElement} from "react";
import {LinearHolidaysMistletoe} from "../icons/LinearHolidaysMistletoe.js";
const styles={linear:LinearHolidaysMistletoe};
function Mistletoe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mistletoe};
