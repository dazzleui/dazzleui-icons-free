const {createElement}=require("react");
const {LinearTextFormattingListOl}=require("../icons/LinearTextFormattingListOl.cjs");
const styles={linear:LinearTextFormattingListOl};
function ListOl({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListOl=ListOl;
