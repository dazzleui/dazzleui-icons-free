const {createElement}=require("react");
const {LinearTextFormattingMenuAlt}=require("../icons/LinearTextFormattingMenuAlt.cjs");
const styles={linear:LinearTextFormattingMenuAlt};
function MenuAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MenuAlt=MenuAlt;
