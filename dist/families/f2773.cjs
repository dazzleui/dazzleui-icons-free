const {createElement}=require("react");
const {LinearFilmVideoHighDefinition}=require("../icons/LinearFilmVideoHighDefinition.cjs");
const styles={linear:LinearFilmVideoHighDefinition};
function HighDefinition({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HighDefinition=HighDefinition;
