import {createElement} from "react";
import {LinearHolidaysChristmasBag} from "../icons/LinearHolidaysChristmasBag.js";
const styles={linear:LinearHolidaysChristmasBag};
function ChristmasBag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChristmasBag};
