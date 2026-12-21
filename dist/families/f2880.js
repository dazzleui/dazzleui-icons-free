import {createElement} from "react";
import {LinearHolidaysTeddyBear} from "../icons/LinearHolidaysTeddyBear.js";
const styles={linear:LinearHolidaysTeddyBear};
function TeddyBear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TeddyBear};
