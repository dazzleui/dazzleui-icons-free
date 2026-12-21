import {createElement} from "react";
import {LinearHolidaysTreeDecoratedAlt1} from "../icons/LinearHolidaysTreeDecoratedAlt1.js";
const styles={linear:LinearHolidaysTreeDecoratedAlt1};
function TreeDecoratedAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TreeDecoratedAlt1};
