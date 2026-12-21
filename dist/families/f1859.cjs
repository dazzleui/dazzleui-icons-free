const {createElement}=require("react");
const {LinearArrowsEnter}=require("../icons/LinearArrowsEnter.cjs");
const styles={linear:LinearArrowsEnter};
function Enter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Enter=Enter;
