import {createElement} from "react";
import {LinearArrowsRefreshCcwAlt3} from "../icons/LinearArrowsRefreshCcwAlt3.js";
const styles={linear:LinearArrowsRefreshCcwAlt3};
function RefreshCcwAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCcwAlt3};
