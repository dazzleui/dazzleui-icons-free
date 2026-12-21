const {createElement}=require("react");
const {LinearMapsSearchAlt2}=require("../icons/LinearMapsSearchAlt2.cjs");
const styles={linear:LinearMapsSearchAlt2};
function SearchAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SearchAlt2=SearchAlt2;
