import {createElement} from "react";
import {LinearArrowsRefreshCcwAlt1} from "../icons/LinearArrowsRefreshCcwAlt1.js";
const styles={linear:LinearArrowsRefreshCcwAlt1};
function RefreshCcwAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCcwAlt1};
