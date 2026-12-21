const {createElement}=require("react");
const {LinearTextFormattingMenu}=require("../icons/LinearTextFormattingMenu.cjs");
const styles={linear:LinearTextFormattingMenu};
function Menu({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Menu=Menu;
