const {createElement}=require("react");
const {LinearPeopleUserBlock}=require("../icons/LinearPeopleUserBlock.cjs");
const styles={linear:LinearPeopleUserBlock};
function UserBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserBlock=UserBlock;
