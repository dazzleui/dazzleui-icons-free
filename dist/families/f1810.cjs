const {createElement}=require("react");
const {LinearArrowsArrowUpFromBracket}=require("../icons/LinearArrowsArrowUpFromBracket.cjs");
const styles={linear:LinearArrowsArrowUpFromBracket};
function ArrowUpFromBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpFromBracket=ArrowUpFromBracket;
