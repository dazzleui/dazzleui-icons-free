const {createElement}=require("react");
const {LinearTextFormattingListCheck}=require("../icons/LinearTextFormattingListCheck.cjs");
const styles={linear:LinearTextFormattingListCheck};
function ListCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListCheck=ListCheck;
