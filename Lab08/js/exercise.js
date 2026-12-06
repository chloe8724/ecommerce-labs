
function displayList(items, selected) {
    document.write('<ul class="list-group">');

    for (var i = 0; i < items.length; i++) {
        if (items[i] == selected) {
            document.write('<li class="list-group-item active">'
                + items[i] + '</li>');
        } else {
            document.write('<li class="list-group-item"><a href="#">'
                + items[i] + '</a></li>');
        }
    }

    document.write('</ul>');
}

function displayPost(post) {
    document.write('<div class="row">');

    document.write('<div class="col-md-2">');
    document.write('<a href="post.php?id=' + post.id + '">');
    document.write('<img src="images/travel/' + post.thumb
        + '" class="img-thumbnail" alt="' + post.title + '">');
    document.write('</a></div>');

    document.write('<div class="col-md-10">');
    document.write('<h2>' + post.title + '</h2>');

    document.write('<div class="details">');
    document.write('Posted by ' + post.user);
    document.write('<span class="pull-right">'
        + post.postdate + '</span>');
    document.write('</div>');

    document.write('<p class="excerpt">'
        + post.excerpt + '</p>');

    document.write('<p><a href="post.php?id=' + post.id
        + '" class="btn btn-primary btn-sm">Read more</a></p>');

    document.write('</div></div>');
}

function displayPagination(totalPages, currentPage) {
    document.write('<ul class="pagination">');
    document.write('<li><a href="#">&laquo;</a></li>');

    for (var i = 1; i <= totalPages; i++) {
        if (i == currentPage) {
            document.write('<li class="active">');
        } else {
            document.write('<li>');
        }

        document.write('<a href="#">' + i + '</a></li>');
    }

    document.write('<li><a href="#">&raquo;</a></li>');
    document.write('</ul>');
}
