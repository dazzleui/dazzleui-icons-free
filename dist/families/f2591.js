import {createElement} from "react";
import {LinearEnergyCloudSearch} from "../icons/LinearEnergyCloudSearch.js";
const styles={linear:LinearEnergyCloudSearch};
function CloudSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudSearch};
