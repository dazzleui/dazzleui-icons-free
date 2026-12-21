const {createElement}=require("react");
const {LinearPeopleUserPlusAlt}=require("../icons/LinearPeopleUserPlusAlt.cjs");
const styles={linear:LinearPeopleUserPlusAlt};
function UserPlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPlusAlt=UserPlusAlt;
