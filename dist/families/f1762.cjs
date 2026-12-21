const {createElement}=require("react");
const {LinearArrowsArrowDownToBracket}=require("../icons/LinearArrowsArrowDownToBracket.cjs");
const styles={linear:LinearArrowsArrowDownToBracket};
function ArrowDownToBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownToBracket=ArrowDownToBracket;
