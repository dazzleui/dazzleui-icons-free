import {createElement} from "react";
import {LinearPeopleUserBlockAlt} from "../icons/LinearPeopleUserBlockAlt.js";
const styles={linear:LinearPeopleUserBlockAlt};
function UserBlockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserBlockAlt};
