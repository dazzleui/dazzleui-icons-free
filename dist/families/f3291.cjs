const {createElement}=require("react");
const {LinearTextFormattingListUlAlt1}=require("../icons/LinearTextFormattingListUlAlt1.cjs");
const styles={linear:LinearTextFormattingListUlAlt1};
function ListUlAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListUlAlt1=ListUlAlt1;
