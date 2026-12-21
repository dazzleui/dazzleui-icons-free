import {createElement} from "react";
import {LinearMapsMap} from "../icons/LinearMapsMap.js";
const styles={linear:LinearMapsMap};
function Map({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Map};
