const {createElement}=require("react");
const {LinearTextFormattingMoveLeft}=require("../icons/LinearTextFormattingMoveLeft.cjs");
const styles={linear:LinearTextFormattingMoveLeft};
function MoveLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoveLeft=MoveLeft;
