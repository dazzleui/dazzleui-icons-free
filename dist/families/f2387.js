import {createElement} from "react";
import {LinearDevicesSimcardSlash} from "../icons/LinearDevicesSimcardSlash.js";
const styles={linear:LinearDevicesSimcardSlash};
function SimcardSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SimcardSlash};
