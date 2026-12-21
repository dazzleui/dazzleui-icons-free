import {createElement} from "react";
import {LinearDevicesFloppyDiskAlt} from "../icons/LinearDevicesFloppyDiskAlt.js";
const styles={linear:LinearDevicesFloppyDiskAlt};
function FloppyDiskAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FloppyDiskAlt};
