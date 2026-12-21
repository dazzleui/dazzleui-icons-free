import {createElement} from "react";
import {LinearPeopleUserMinusAlt} from "../icons/LinearPeopleUserMinusAlt.js";
const styles={linear:LinearPeopleUserMinusAlt};
function UserMinusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserMinusAlt};
