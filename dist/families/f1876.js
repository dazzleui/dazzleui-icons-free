import {createElement} from "react";
import {LinearArrowsRefreshCwAlt1} from "../icons/LinearArrowsRefreshCwAlt1.js";
const styles={linear:LinearArrowsRefreshCwAlt1};
function RefreshCwAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCwAlt1};
