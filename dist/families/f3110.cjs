const {createElement}=require("react");
const {LinearPeopleUserXmarkAlt1}=require("../icons/LinearPeopleUserXmarkAlt1.cjs");
const styles={linear:LinearPeopleUserXmarkAlt1};
function UserXmarkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserXmarkAlt1=UserXmarkAlt1;
