const {createElement}=require("react");
const {LinearPeopleUserPlusAlt1}=require("../icons/LinearPeopleUserPlusAlt1.cjs");
const styles={linear:LinearPeopleUserPlusAlt1};
function UserPlusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPlusAlt1=UserPlusAlt1;
