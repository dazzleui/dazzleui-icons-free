const {createElement}=require("react");
const {LinearTextFormattingMenuAlt2}=require("../icons/LinearTextFormattingMenuAlt2.cjs");
const styles={linear:LinearTextFormattingMenuAlt2};
function MenuAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MenuAlt2=MenuAlt2;
