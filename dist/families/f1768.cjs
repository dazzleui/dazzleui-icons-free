const {createElement}=require("react");
const {LinearArrowsArrowNarrowBottomAlignment}=require("../icons/LinearArrowsArrowNarrowBottomAlignment.cjs");
const styles={linear:LinearArrowsArrowNarrowBottomAlignment};
function ArrowNarrowBottomAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowBottomAlignment=ArrowNarrowBottomAlignment;
