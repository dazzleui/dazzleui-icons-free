const {createElement}=require("react");
const {LinearArrowsArrowNarrowRightMove}=require("../icons/LinearArrowsArrowNarrowRightMove.cjs");
const styles={linear:LinearArrowsArrowNarrowRightMove};
function ArrowNarrowRightMove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowRightMove=ArrowNarrowRightMove;
