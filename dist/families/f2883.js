import {createElement} from "react";
import {LinearHolidaysTreeDecorated} from "../icons/LinearHolidaysTreeDecorated.js";
const styles={linear:LinearHolidaysTreeDecorated};
function TreeDecorated({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TreeDecorated};
