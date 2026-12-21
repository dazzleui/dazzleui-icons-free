const {createElement}=require("react");
const {LinearTextFormattingMenuAlt1}=require("../icons/LinearTextFormattingMenuAlt1.cjs");
const styles={linear:LinearTextFormattingMenuAlt1};
function MenuAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MenuAlt1=MenuAlt1;
