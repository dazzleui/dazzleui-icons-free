import {createElement} from "react";
import {LinearHolidaysChristmasCandle} from "../icons/LinearHolidaysChristmasCandle.js";
const styles={linear:LinearHolidaysChristmasCandle};
function ChristmasCandle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChristmasCandle};
