import {createElement} from "react";
import {LinearMapsRoute} from "../icons/LinearMapsRoute.js";
const styles={linear:LinearMapsRoute};
function Route({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Route};
