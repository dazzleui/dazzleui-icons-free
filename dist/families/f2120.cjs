const {createElement}=require("react");
const {LinearChartsSquarePollVertical}=require("../icons/LinearChartsSquarePollVertical.cjs");
const styles={linear:LinearChartsSquarePollVertical};
function SquarePollVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquarePollVertical=SquarePollVertical;
