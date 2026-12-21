const {createElement}=require("react");
const {LinearTextFormattingListUl}=require("../icons/LinearTextFormattingListUl.cjs");
const styles={linear:LinearTextFormattingListUl};
function ListUl({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListUl=ListUl;
