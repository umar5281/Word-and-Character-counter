 let text = document.getElementById('text');
        text.addEventListener('input', counting);
        function counting(){
            var text = this.value;
            let char = text.length;
            document.getElementById("char").innerHTML = char;
            text = text.trim();
            let word = text.split(" ");
            let clean = word.filter(function(elm){
                return elm != "";
            })
            document.getElementById('word').innerHTML = clean.length;
        }