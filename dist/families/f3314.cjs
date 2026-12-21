const {createElement}=require("react");
const {LinearTextFormattingSquareList}=require("../icons/LinearTextFormattingSquareList.cjs");
const styles={linear:LinearTextFormattingSquareList};
function SquareList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareList=SquareList;
