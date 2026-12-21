const {createElement}=require("react");
const {LinearArrowsArrowNarrowLeftAlignment}=require("../icons/LinearArrowsArrowNarrowLeftAlignment.cjs");
const styles={linear:LinearArrowsArrowNarrowLeftAlignment};
function ArrowNarrowLeftAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowLeftAlignment=ArrowNarrowLeftAlignment;
