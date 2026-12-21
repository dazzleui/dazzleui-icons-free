const {createElement}=require("react");
const {LinearEditingSquareDotsVertical}=require("../icons/LinearEditingSquareDotsVertical.cjs");
const styles={linear:LinearEditingSquareDotsVertical};
function SquareDotsVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDotsVertical=SquareDotsVertical;
