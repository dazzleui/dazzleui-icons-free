import {createElement} from "react";
import {LinearPeopleUserMinusAlt1} from "../icons/LinearPeopleUserMinusAlt1.js";
const styles={linear:LinearPeopleUserMinusAlt1};
function UserMinusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserMinusAlt1};
