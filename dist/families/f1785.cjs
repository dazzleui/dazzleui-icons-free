const {createElement}=require("react");
const {LinearArrowsArrowNarrowUpMove}=require("../icons/LinearArrowsArrowNarrowUpMove.cjs");
const styles={linear:LinearArrowsArrowNarrowUpMove};
function ArrowNarrowUpMove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowUpMove=ArrowNarrowUpMove;
