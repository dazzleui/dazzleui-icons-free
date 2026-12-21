import {createElement} from "react";
import {LinearArrowsRefreshCcwAlt2} from "../icons/LinearArrowsRefreshCcwAlt2.js";
const styles={linear:LinearArrowsRefreshCcwAlt2};
function RefreshCcwAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCcwAlt2};
